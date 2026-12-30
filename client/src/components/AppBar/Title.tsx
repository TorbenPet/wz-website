const AppBarTitle = () => {
  return (
    <div className="flex items-center gap-2">
      <span className="pb-1.5 text-3xl font-bold sm:text-[48px]">WZ</span>
      <span
        aria-hidden="true"
        className="h-7 w-[2px] shrink-0 bg-amber-400 sm:h-[2.3em]"
      />
      <span className="flex h-[2.4em] flex-col justify-between pb-0.5 text-xs leading-none font-semibold text-cyan-500 sm:text-lg">
        <span>SCHÄDLINGS</span>
        <span>BEKÄMPFUNG</span>
      </span>
    </div>
  );
};

export default AppBarTitle;
