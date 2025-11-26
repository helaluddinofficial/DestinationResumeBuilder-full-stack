import React from "react";

const ResumeSummaryCard = ({ imgUrl = null, title = "Untitled", lastUpdated = "", onSelect = () => { } }) => {
    const placeholder = "https://via.placeholder.com/300x180?text=No+Preview";

    return (
        <div
            className="m-5 bg-white rounded-2xl h-[300px] flex flex-col items-center  shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition"
            onClick={onSelect}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => { if (e.key === 'Enter') onSelect(); }}
        >
            <div className="h-40 w-full bg-gray-100 flex items-center justify-center">
                <img
                    src={imgUrl || placeholder}
                    alt={title}
                    className="object-cover h-full w-full"
                />
            </div>
            <div className="p-4">
                <h4 className="text-lg font-semibold text-gray-800 truncate">{title}</h4>
                {lastUpdated && (
                    <p className="text-sm text-gray-500 mt-2">Last updated: {lastUpdated}</p>
                )}
            </div>
        </div>
    );
};

export default ResumeSummaryCard;
