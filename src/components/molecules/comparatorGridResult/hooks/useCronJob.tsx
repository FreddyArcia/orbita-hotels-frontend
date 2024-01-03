export const CronJobResearch = (fn: any, onChange: any) => {
  let lastResult: any;

  const executeFunction = () => {
    const result = fn();

    // Si la promesa se resuelve o rechaza
    Promise.resolve(result)
      .then((newResult) => {
        if (lastResult !== undefined && newResult !== lastResult) {
          onChange(newResult);
        } else {
          lastResult = newResult;
        }
      })
      .catch((error) => {
        console.error('[Error CronJobResearch fallo]', error);
      });
  };

  executeFunction();
};
