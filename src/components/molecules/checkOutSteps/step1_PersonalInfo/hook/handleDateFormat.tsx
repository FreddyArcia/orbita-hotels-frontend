export const handleDateFormat = (dataDate: string) => {
    if (!dataDate) {
      const currentDate = new Date();
      return {
        year: currentDate.getFullYear(),
        month: currentDate.getMonth() + 1,
        day: currentDate.getDate(),
      };
    }

    const parts = dataDate.split("-");

    return {
      year: parseInt(parts[0], 10),
      month: parseInt(parts[1], 10),
      day: parseInt(parts[2], 10),
    };
  };