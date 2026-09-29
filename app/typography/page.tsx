

function page() {
    return (
        <div className="grid grid-cols-3 grid-rows-1 gap-[28px] divide-x-1 w-full h-auto bg-[#f0f0f0]">
            <div className="border-dashed p-[28px]">
                <div className="text-[32px] font-bold text-[#5A5A5A]">标题1</div>
                <div className="text-[32px] font-bold text-[#5A5A5A]">Title 1</div>
            </div>
            <div className="border-dashed p-[28px]">
                <div className="text-[24px] font-normal text-[#5A5A5A]">标题2</div>
                <div className="text-[24px] font-normal text-[#5A5A5A]">Title 2</div>
            </div>
            <div className="border-dashed p-[28px]">
                <div className="text-[20px] font-light text-[#5A5A5A]">标题3</div>
                <div className="text-[20px] font-light text-[#5A5A5A]">Title 3</div>
            </div>
        </div>

    );
}

export default page;