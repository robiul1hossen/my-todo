import Link from "next/link";
import React from "react";
import { IoTrashOutline } from "react-icons/io5";

const RemoveBtn = () => {
  return (
    <button>
      <Link href={"/"}>
        <IoTrashOutline size={24} />
      </Link>
    </button>
  );
};

export default RemoveBtn;
