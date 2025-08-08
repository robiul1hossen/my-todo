import Link from "next/link";

const NavBar = () => {
  return (
    <div>
      <nav className="flex justify-between items-center bg-slate-800 my-5 py-4 px-8 text-white">
        <Link className="text-2xl font-bold" href={"/"}>
          Apollo Coding
        </Link>
        <Link
          className="text-xl font-medium bg-amber-500 px-4 py-2 rounded-md"
          href={"/addTodo"}>
          Add Todo
        </Link>
      </nav>
    </div>
  );
};

export default NavBar;
