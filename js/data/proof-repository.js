window.ProofRepository = (() => {
  const PROOF_RECORDS = [
    {
      id: "i-1",
      number: "I.1",
      title: "Equilateral triangle",
      subtitle: "Given a finite straight line",
      depth: 0,
      steps: [
        { title: "Draw the given segment", text: "Begin with the segment AB." },
        { title: "Draw the first circle", text: "Place the centre at A and draw a circle through B." },
        { title: "Draw the second circle", text: "Place the centre at B and draw a circle through A." },
        { title: "Join the intersection", text: "Connect C to A and B to form an equilateral triangle." }
      ]
    },
    {
      id: "i-2",
      number: "I.2",
      title: "Place a segment",
      subtitle: "Requires I.1",
      depth: 1
    },
    {
      id: "i-3",
      number: "I.3",
      title: "Cut a segment",
      subtitle: "Requires I.2",
      depth: 2
    },
    {
      id: "i-4",
      number: "I.4",
      title: "SAS triangles",
      subtitle: "Congruence proposition",
      depth: 1
    },
    {
      id: "i-5",
      number: "I.5",
      title: "Isosceles base angles",
      subtitle: "Requires I.3 and I.4",
      depth: 2
    }
  ];

  class ProofRepository {
    constructor(records = PROOF_RECORDS) {
      this.records = Array.isArray(records) ? records : [];
    }

    getAll() {
      const Proof = window.EuclidDomain.Proof;
      return this.records.map((record) => new Proof(record));
    }

    getById(id) {
      if (typeof id !== "string") return null;
      const Proof = window.EuclidDomain.Proof;
      const record = this.records.find((item) => item.id === id);
      return record ? new Proof(record) : null;
    }
  }

  return { ProofRepository };
})();
