import photo from "../assets/laxmi-portrait.jpg";

const Portrait = () => (
  <img
    src={photo}
    alt="Laxmi Lamichhane"
    width={1000}
    height={1650}
    loading="lazy"
    className="h-auto w-full max-w-[260px] lg:max-w-[320px] rounded-3xl"
  />
);

export default Portrait;
