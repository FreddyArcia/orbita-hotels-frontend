export const CronJobResearch = (fn: any, interval: number, onChange: any) => {
  let lastResult: any;
  const intervalInMilliseconds = interval * 2000;

  const executeFunction = () => {
    const result = fn();

    // Si la promesa se resuelve o rechaza
    Promise.resolve(result)
      .then((newResult) => {
        if (lastResult !== undefined && newResult !== lastResult) {
          onChange(newResult);
        } else {
          lastResult = newResult;
          setTimeout(executeFunction, intervalInMilliseconds);
        }
      })
      .catch((error) => {
        console.error('[Error CronJobResearch fallo]', error);
        setTimeout(executeFunction, intervalInMilliseconds);
      });
  };

  executeFunction();
};
