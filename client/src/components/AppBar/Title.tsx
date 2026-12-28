const AppBarTitle = () => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[48px] pb-1.5 font-bold ">WZ</span>
      <span
        aria-hidden="true"
        className="h-[2.3em] w-[2px] shrink-0 bg-amber-400"
      />
      <span className="flex pb-0.5 h-[2.4em] flex-col justify-between text-lg leading-none font-semibold text-cyan-500">
        <span>SCHÄDLINGS</span>
        <span>BEKÄMPFUNG</span>
      </span>
    </div>
  );
};

export default AppBarTitle;
