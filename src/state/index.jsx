import {useState} from "react";

export default function State () {
    /**
     * Nguyên lý useState là tạo 1 biến để trả lại 1 mảng
     * count hiện tại có giá trị mặc định là 0;
     * setCount: là hàm để cập nhật lại giá trị mới cho count
     */
    const [count, setCount] = useState(0);
    console.log("State Component");

    const handleIncrement = () => {
        setCount(count + 1);
    }

    return (
        <div>
            <h1>State</h1>
            <p>Number: {count}</p>
            <button onClick={handleIncrement} type="button" className="text-white bg-success box-border border border-transparent hover:bg-success-strong focus:ring-4 focus:ring-success-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">Increment</button>


        </div>
    )
}