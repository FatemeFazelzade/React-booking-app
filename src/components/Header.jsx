import { useState, useRef } from "react";
import { MdLocationOn } from "react-icons/md";
import { HiCalendar, HiUsers, HiSearch, HiMinus, HiPlus } from "react-icons/hi";
import useOutsideClick from "../hooks/useOutsideClick";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { DateRange } from "react-date-range";
import { format } from "date-fns";

function Header() {
  const [destination, setDestination] = useState("");
  const [isOpenOptions, setIsOpenOptions] = useState(false);
  const [options, setOptions] = useState({
    adults: 1,
    children: 0,
    rooms: 1,
  });
  const [openDate, setOpenDate] = useState(false);
  const [date, setDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const optionsRef = useRef(null);
  const dateRef = useRef(null);

  useOutsideClick(optionsRef, () => setIsOpenOptions(false));
  useOutsideClick(dateRef, () => setOpenDate(false));

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", destination);
  };

  const handleOption = (name, operation) => {
    setOptions((prev) => ({
      ...prev,
      [name]: operation === "inc" ? prev[name] + 1 : prev[name] - 1,
    }));
  };

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-title">Find Your Next Stay</h1>
        <p className="header-subtitle">
          Search low prices on hotels, homes, and much more...
        </p>

        <form className="header-search" onSubmit={handleSearch}>
          <div className="header-search-item">
            <MdLocationOn className="header-icon location-icon" />
            <input
              type="text"
              placeholder="Where are you going?"
              className="header-search-input"
              name="destination"
              id="destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              autoComplete="off"
            />
            <span className="seperator"></span>
          </div>

          <div className="header-search-item" ref={dateRef}>
            <HiCalendar className="header-icon date-icon" />
            <div
              className="date-drop-down"
              role="button"
              tabIndex={0}
              onClick={() => setOpenDate((prev) => !prev)}
            >
              {`${format(date[0].startDate, "MM/dd/yyyy")} to ${format(
                date[0].endDate,
                "MM/dd/yyyy",
              )}`}
            </div>

            {openDate && (
              <DateRange
                ranges={date}
                onChange={(item) => setDate([item.selection])}
                minDate={new Date()}
                moveRangeOnFirstSelection={false}
                className="date-range-picker"
              />
            )}
            <span className="seperator"></span>
          </div>

          <div className="header-search-item" ref={optionsRef}>
            <HiUsers className="header-icon user-icon" />
            <div
              id="option-drop-down"
              role="button"
              tabIndex={0}
              onClick={() => setIsOpenOptions(!isOpenOptions)}
            >
              {options.adults} adult &bull; {options.children} children &bull;{" "}
              {options.rooms} room
            </div>
            {isOpenOptions && (
              <GuestOptions options={options} handleOption={handleOption} />
            )}
          </div>

          <button
            type="submit"
            className="header-search-btn"
            aria-label="Search"
          >
            <HiSearch className="search-btn-icon" />
            <span>Search</span>
          </button>
        </form>
      </div>
    </header>
  );
}

export default Header;

function GuestOptions({ options, handleOption }) {
  return (
    <div className="guest-options">
      <OptionItem
        type="adults"
        options={options}
        minLimit={1}
        handleOption={handleOption}
      />
      <OptionItem
        type="children"
        options={options}
        minLimit={0}
        handleOption={handleOption}
      />
      <OptionItem
        type="rooms"
        options={options}
        minLimit={1}
        handleOption={handleOption}
      />
    </div>
  );
}

function OptionItem({ type, options, minLimit, handleOption }) {
  return (
    <div className="guest-option-item">
      <div className="guest-option-text">{type}</div>
      <div className="guest-option-counter">
        <button
          type="button"
          className="guest-option-btn"
          disabled={options[type] <= minLimit}
          onClick={() => handleOption(type, "dec")}
        >
          <HiMinus />
        </button>
        <span className="guest-option-number">{options[type]}</span>
        <button
          type="button"
          className="guest-option-btn"
          onClick={() => handleOption(type, "inc")}
        >
          <HiPlus />
        </button>
      </div>
    </div>
  );
}
