"use strict";
(function(root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.randomAllReport = api;
})(typeof window !== "undefined" ? window : null, function() {
  const SUBJECT_ORDER = ["文法N2", "文法N3", "語彙", "テーマ別", "漢字"];
  const has = (object, key) => Object.prototype.hasOwnProperty.call(object || {}, String(key));
  const first = (...values) => values.find(value => value !== undefined && value !== null && value !== "");

  function subjectOf(question) {
    const explicit = question && question._randomSubject;
    if (SUBJECT_ORDER.includes(explicit)) return explicit;
    const source = String(question && question._sourceSubject || "");
    if (source === "n3" || source === "n3-grammar") return "文法N3";
    if (source === "vocabulary") return "語彙";
    if (source === "kanji") return "漢字";
    if (source.startsWith("theme-betsu-")) return "テーマ別";
    return "文法N2";
  }

  function unitOf(question, subject) {
    if (subject === "文法N2") {
      const chapter = first(question._randomChapter, question.ch, question.chapter, "1");
      return { key: "chapter:" + chapter, type: "chapter", value: String(chapter), label: "第" + chapter + "課" };
    }
    if (subject === "文法N3") {
      const block = first(question._randomChapter, question.block, question.ch, question.chapter, "1");
      return { key: "block:" + block, type: "block", value: String(block), label: block === "J" ? "補充 J" : "第" + block + "課" };
    }
    if (subject === "語彙") {
      const meta = question._randomChapter && typeof question._randomChapter === "object" ? question._randomChapter : {};
      const week = first(question.week, meta.week, "all");
      const day = first(question.day, meta.day, null);
      return { key: "week:" + week + ":day:" + (day == null ? "all" : day), type: "week-day", week: String(week), day: day == null ? null : String(day), label: day == null ? "第" + week + "週" : "第" + week + "週 · 第" + day + "日" };
    }
    if (subject === "テーマ別") {
      const chapter = first(question._randomChapter, question.themeChapter, question.chapter, "全課");
      const category = first(question._randomSubcategory, question.themeCategory, "");
      return { key: "theme:" + chapter + ":" + category, type: "theme-chapter", value: String(chapter), category: String(category), label: (category ? category + " · " : "") + (String(chapter) === "0" || chapter === "全課" ? "全課" : "第" + chapter + "課") };
    }
    const step = first(question._randomChapter, question.step, "1");
    const number = first(question._randomNumber, question.number, null);
    return { key: "step:" + step, type: "step", value: String(step), number: number == null ? null : String(number), label: "ステップ " + step };
  }

  function itemLabel(question, subject, unit) {
    if (subject === "語彙") return String(first(question.term, question.word, question.grammar, unit.label));
    if (subject === "漢字") return String(first(question.word, question.term, question.kanji, question.prompt, "漢字"));
    if (subject === "テーマ別") return String(first(question.grammarName, question.term, question.word, question.prompt, unit.label));
    return String(first(question.grammarName, question.grammar, question.term, question.word, question.form, question.prompt, unit.label));
  }

  function buildReport(input) {
    const questions = Array.isArray(input && input.questions) ? input.questions : [];
    const order = Array.isArray(input && input.order) ? input.order : [];
    const answers = input && input.answers || {};
    const subjects = Object.fromEntries(SUBJECT_ORDER.map(name => [name, {
      subject: name, total: 0, answered: 0, correct: 0, accuracy: 0, units: []
    }]));
    const unitMaps = Object.fromEntries(SUBJECT_ORDER.map(name => [name, new Map()]));
    const reviewMaps = Object.fromEntries(SUBJECT_ORDER.map(name => [name, new Map()]));

    order.forEach((questionIndex, position) => {
      const question = questions[questionIndex];
      if (!question) return;
      const subject = subjectOf(question);
      const summary = subjects[subject];
      const unit = unitOf(question, subject);
      summary.total++;
      let unitSummary = unitMaps[subject].get(unit.key);
      if (!unitSummary) {
        unitSummary = { ...unit, total: 0, answered: 0, correct: 0, accuracy: 0 };
        unitMaps[subject].set(unit.key, unitSummary);
      }
      unitSummary.total++;

      if (!has(answers, position)) return;
      const selected = Number(answers[position]);
      const correct = selected === Number(question.answer);
      summary.answered++;
      unitSummary.answered++;
      if (correct) {
        summary.correct++;
        unitSummary.correct++;
        return;
      }

      const label = itemLabel(question, subject, unit);
      const reviewKey = unit.key + "|" + label;
      let review = reviewMaps[subject].get(reviewKey);
      if (!review) {
        review = { subject, label, unit, count: 0, questionIndices: [], positions: [] };
        reviewMaps[subject].set(reviewKey, review);
      }
      review.count++;
      review.questionIndices.push(questionIndex);
      review.positions.push(position + 1);
    });

    const subjectRows = SUBJECT_ORDER.map(name => {
      const row = subjects[name];
      row.accuracy = row.answered ? Math.round(row.correct / row.answered * 100) : 0;
      row.units = Array.from(unitMaps[name].values()).map(unit => ({
        ...unit,
        accuracy: unit.answered ? Math.round(unit.correct / unit.answered * 100) : 0
      }));
      return row;
    });
    const reviewPoints = SUBJECT_ORDER.map(name => ({
      subject: name,
      items: Array.from(reviewMaps[name].values()).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    })).filter(group => group.items.length);
    return { subjects: subjectRows, reviewPoints, subjectOrder: SUBJECT_ORDER.slice() };
  }

  return { SUBJECT_ORDER: SUBJECT_ORDER.slice(), subjectOf, unitOf, buildReport };
});
