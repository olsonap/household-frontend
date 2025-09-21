// src/components/Widgets/DaysOfWeek.jsx
import React, { useEffect, useState } from 'react';

function DaysOfWeek({ days }) {
    /*
    Render square boxes for each day (the first letter) of the week.
    Provided a list of days, highlight the selected days, and cross out and gray out the unselected days.
    Days will be a list of integers from 0-6, where 0 is Sunday and 6 is Saturday.
    Example: [0, 2, 4] would highlight Sunday, Tuesday, and Thursday.
    Example: [1, 3, 5] would highlight Monday, Wednesday, and Friday.
    Example: [6] would highlight Saturday.
    */
    const [currentDay, setCurrentDay] = useState(null);

    useEffect(() => {
        const today = new Date().getDay();
        setCurrentDay(today);
    }, []);
    return (
        <div className="flex space-x-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => {
                const isSelected = days.includes(index);
                const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                return (
                    <div
                        key={index}
                        data-tip={dayNames[index]}
                        className={`
                            tooltip tooltip-bottom relative w-8 h-8 flex items-center
                            justify-center border rounded ${
                                isSelected
                                    ? 'bg-primary text-white font-bold'
                                    : 'bg-gray-200 text-gray-400'
                            } ${
                                currentDay === index
                                    ? 'border-2 border-green-500'
                                    : 'border border-gray-300'
                            }
                        `}
                    >
                        {day}
                        {!isSelected && (
                            <span
                                className="absolute left-0 top-0 w-full h-full pointer-events-none"
                                aria-hidden="true"
                            >
                                <svg
                                    width="100%"
                                    height="100%"
                                    viewBox="0 0 32 32"
                                    className="block"
                                >
                                    <line
                                        x1="0"
                                        y1="0"
                                        x2="32"
                                        y2="32"
                                        stroke="#a3a3a3"
                                        strokeWidth="2"
                                    />
                                </svg>
                            </span>
                        )}
                    </div>
                );
            })}
        </div>
    );

}

export default DaysOfWeek;
