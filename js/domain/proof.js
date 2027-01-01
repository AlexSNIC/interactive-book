window.EuclidDomain = (() => {
  class ProofStep {
    constructor(title, text) {
      this.title = typeof title === "string" && title.trim() ? title.trim() : "Untitled step";
      this.text = typeof text === "string" ? text.trim() : "";
    }
  }

  class Proof {
    constructor({ id, number, title, subtitle, depth, steps = [] }) {
      this.id = typeof id === "string" ? id : "";
      this.number = typeof number === "string" ? number : "";
      this.title = typeof title === "string" ? title : "Untitled proposition";
      this.subtitle = typeof subtitle === "string" ? subtitle : "";
      this.depth = Number.isInteger(depth) && depth >= 0 ? depth : 0;
      this.steps = Array.isArray(steps)
        ? steps.map((step) => new ProofStep(step.title, step.text))
        : [];
    }

    matches(query) {
      const normalized = typeof query === "string" ? query.trim().toLowerCase() : "";
      if (!normalized) return true;
      return this.number.toLowerCase().includes(normalized)
        || this.title.toLowerCase().includes(normalized);
    }

    hasDetailedSteps() {
      return this.steps.length > 0;
    }

    getStep(index) {
      if (!this.hasDetailedSteps()) return null;
      const safeIndex = Number.isInteger(index) ? index : 0;
      const clamped = Math.max(0, Math.min(safeIndex, this.steps.length - 1));
      return this.steps[clamped];
    }
  }

  return { ProofStep, Proof };
})();
