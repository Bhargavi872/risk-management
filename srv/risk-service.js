module.exports = (srv) => {
  srv.after('READ', 'Risks', (data) => {

    if (!data) return;

    const arr = Array.isArray(data) ? data : [data];

    for (const risk of arr) {
      if (!risk) continue;

      switch (risk.prio_code) {
        case 'H':
          risk.criticality = 1;
          break;
        case 'M':
          risk.criticality = 2;
          break;
        case 'L':
          risk.criticality = 3;
          break;
        default:
          risk.criticality = 0;
      }
    }
  });
};