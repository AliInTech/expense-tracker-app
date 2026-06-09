import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

const DateRangeFilter = ({ startDate, endDate, setStartDate, setEndDate }) => {
    return (
        <div className="flex gap-4 items-center bg-white p-3 rounded-lg shadow-sm border">
            <span className="font-semibold text-gray-600">Period:</span>
            <DatePicker 
                selected={startDate} 
                onChange={(date) => setStartDate(date)} 
                selectsStart 
                startDate={startDate} 
                endDate={endDate}
                className="border p-2 rounded"
            />
            <span className="text-gray-400">to</span>
            <DatePicker 
                selected={endDate} 
                onChange={(date) => setEndDate(date)} 
                selectsEnd 
                startDate={startDate} 
                endDate={endDate} 
                minDate={startDate}
                className="border p-2 rounded"
            />
        </div>
    );
};
export default DateRangeFilter;