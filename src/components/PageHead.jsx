export function PageHead({ title, children }) {
  return (
    <div className="bg-[radial-gradient(60%_120%_at_85%_100%,#4a0f12,#000)]">
      <div className="shell pt-36 pb-14 sm:pt-44 sm:pb-20">
        <h1 className="wide max-w-4xl text-4xl leading-[1.05] font-bold sm:text-6xl">{title}</h1>
        {children && <p className="mt-5 max-w-2xl text-lg text-silver">{children}</p>}
      </div>
      <div className="flag" aria-hidden="true" />
    </div>
  );
}
