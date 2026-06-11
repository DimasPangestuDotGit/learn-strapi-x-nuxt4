export const useStrapiData = () => {
  const { find, create } = useStrapi();

  const getNews = async () => {
    const { data } = await find("articles", {
      populate: ["cover"],
      sort: ["publishedAt:desc"],
    } as any);
    return data;
  };

  const getProducts = async () => {
    const { data } = await find("products", {
      populate: ["image"],
    });
    return data;
  };

  const getEvents = async () => {
    const { data } = await find("events", {
      sort: ["startDate:asc"],
    });
    return data;
  };

  const submitInquiry = async (payload: object) => {
    return await create("inquiries", payload);
  };

  return { getNews, getProducts, getEvents, submitInquiry };
};
