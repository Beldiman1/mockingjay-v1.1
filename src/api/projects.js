export async function getProjects() {
  // temporary mock so the page renders; we’ll replace with real MJ logic later
  return [
    { id: 'OPP-001', name: 'Sample Opportunity A', pm: 'Joseph Beldiman', percent: 50 },
    { id: 'OPP-002', name: 'Sample Opportunity B', pm: 'Matt Triana', percent: 10 },
  ];
}
