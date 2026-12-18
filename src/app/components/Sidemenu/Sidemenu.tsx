import NavLinks from "./components/NavLink";

export const Sidemenu = () => {
  return (
    <aside className="sticky top-0 z-20 w-full border bg-[#bfde42] px-4 py-3 md:px-20">
      <nav aria-label="Main">
        <NavLinks />
      </nav>
    </aside>
  );
};
