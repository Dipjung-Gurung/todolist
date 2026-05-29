
export const setData = (items) => {
  localStorage.setItem("item", JSON.stringify(items));
};

export const getData = () => {
  const data = localStorage.getItem("item");
  return data ? JSON.parse(data) : [];
};