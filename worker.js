self.onmessage = event => {
  const limit = Number(event.data?.limit || 100000);
  let sum = 0;
  for (let i = 1; i <= limit; i++) sum += i;
  self.postMessage(sum.toLocaleString("de-AT"));
};
