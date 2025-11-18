export const formatDate = (
    dateAsString: Date | string | undefined,
    dateStyle: "full" | "long" | "medium" | "short" | undefined = 'medium',
    timeStyle: "full" | "long" | "medium" | "short" | 'skip' | undefined = 'short',
  ) => {
  if(!dateAsString) return '';
  if (timeStyle === 'skip') timeStyle=undefined
  const date = new Date(dateAsString);
  return new Intl.DateTimeFormat('en-US',{ dateStyle: dateStyle, timeStyle: timeStyle }).format(date)
};
