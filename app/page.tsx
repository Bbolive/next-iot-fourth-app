"use client";
import { useState } from "react";

import Image from "next/image";
import logoImg from "@/assets/images/task.png";
import Footer from "@/components/footer";
import Swel from "sweetalert2";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const [secureCode, setSecureCode] = useState("");

  const handleAccessClick = () => {
    if (secureCode.trim() === "") {
      Swel.fire({
        icon: "warning",
        title: "กรุณากรอก Secure Code",
        confirmButtonText: "ตกลง",
      });
      return;
    }

    // ตรวจสอบว่า Secure Code ตรงกับค่าที่กำหนดหรือไม่
    if (secureCode.toLowerCase() === "iotsau2026") {
      {
        router.push("/showalltask");
      }
    } else {
      Swel.fire({
        icon: "warning",
        text: "คำเตือน",
        title: "Secure Code ไม่ถูกต้องกรุณาลองใหม่อีกครั้ง...",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#3085d6",
      });
    }
  };

  return (
    <div>
      <div className="mt-20 border-2 border-gray-300 rounded-md shadow-md w-3/5 mx-auto flex flex-col items-center p-10">
        <Image src={logoImg} alt="Logo" width={150} height={150} />

        <h1 className="text-2xl text-blue-700 font-bold mt-5">
          Manage Task App
        </h1>

        <input
          type="text"
          placeholder="Secure Code"
          className="mt-5 p-2 rounded w-1/2 border-2 border-gray-300"
          value={secureCode}
          onChange={(e) => setSecureCode(e.target.value)}
        />

        <button
          className="mt-5 p-2 rounded w-1/2 bg-orange-600 text-white hover:bg-orange-800"
          onClick={handleAccessClick}
        >
          เข้าใช้งาน
        </button>

        <Footer />
      </div>
    </div>
  );
}
