function PageTitle({ title, description }) {
  return (
    <div className="w-full mb-4">
      <div className="w-fit mx-auto">
        <div className="relative mb-2">
          <p className="relative px-5 border-b-2 font-bold w-fit mx-auto text-lg pb-2">
            {title}
          </p>
          <span className="absolute z-10 w-4 h-4 rounded-full border-2 -bottom-2 left-1/2 bg-base-300 -translate-x-1/2"></span>
        </div>
        <span className="text-sm">{description}</span>
      </div>
    </div>
  );
}

export default PageTitle;
