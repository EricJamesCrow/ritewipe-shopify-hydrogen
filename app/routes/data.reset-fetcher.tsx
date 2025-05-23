export const action = () => {
    return null;
}

export const resetFetcher = (fetcher: any) => {
    fetcher.submit({}, { action: "/data/reset-fetcher", method: "post" });
  };