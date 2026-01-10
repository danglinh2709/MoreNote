import { useState } from "react";
import "./Template.css";
import { FiChevronDown, FiFilter, FiMoreVertical } from "react-icons/fi";

function Template() {
  const [showOption, setShowOption] = useState(false);
  const [isHoverOption, setIsHoverOption] = useState(false);

  const [showFilterBox, setShowFilterBox] = useState(false);
  const [isHoverFilter, setIsHoverFilter] = useState(false);

  const [showViewOption, setShowViewOption] = useState(false);
  const [isHoverView, setIsHoverView] = useState(false);

  const handleClick = (type) => {
    if (type === "option") {
      setShowOption(!showOption);
      setShowFilterBox(false);
      setShowViewOption(false);
    } else if (type === "filter") {
      setShowFilterBox(!showFilterBox);
      setShowOption(false);
      setShowViewOption(false);
    } else if (type === "view") {
      setShowViewOption(!showViewOption);
      setShowOption(false);
      setShowFilterBox(false);
    }
  };

  return (
    <>
      <div className="template">
        <h1>Mẫu</h1>
        <div className="template-icon">
          {/* Dropdown arrow */}

          <FiChevronDown
            className={`icontem ${showOption ? "active" : ""}`}
            title="Dropdown"
            onClick={() => handleClick("option")}
            onMouseEnter={() => setIsHoverOption(true)}
            onMouseLeave={() => setIsHoverOption(false)}
          />

          {/* Filter */}
          <div
            className="icon-wrapper"
            onMouseEnter={() => setIsHoverFilter(true)}
            onMouseLeave={() => setIsHoverFilter(false)}
            onClick={() => handleClick("filter")}
          >
            <FiFilter className="icon-filter" title="Filter" />
          </div>

          {/* View options */}
          <div
            className="icon-view"
            onMouseEnter={() => setIsHoverView(true)}
            onMouseLeave={() => setIsHoverView(false)}
            onClick={() => handleClick("view")}
          >
            <FiMoreVertical className="icon" title="View options" />
          </div>
        </div>
        {/* show hover  */}
        {isHoverOption && !showOption && (
          <div className="template-boxoption">sort option</div>
        )}
        {/* show option */}
        {showOption && (
          <div className="template-dropdown">
            <p>sort by</p>
            <button>Title</button>
            <button>Date updated</button>
            <button>Date created</button>
            <div></div>
            <button>Show notes in groups</button>
          </div>
        )}
        {/* hover add filter */}
        {isHoverFilter && !showFilterBox && (
          <div className="template-boxfilter">add filter</div>
        )}
        {/* show add filter */}
        {showFilterBox && (
          <div className="filter-box">
            <div className="filter-header">
              <h4>Add Filters</h4>
              <button className="clear-btn">Clear all</button>
            </div>

            <div className="filter-item">
              <span>Tags</span>
              <select>
                <option>Select</option>
                <option>Work</option>
                <option>Personal</option>
              </select>
            </div>

            <div className="filter-item">
              <span>Located in</span>
              <select>
                <option>Notebook 1</option>
                <option>Notebook 2</option>
              </select>
            </div>

            <div className="filter-item">
              <span>Created</span>
              <select>
                <option>Today</option>
                <option>This week</option>
                <option>This month</option>
              </select>
            </div>

            <div className="filter-item">
              <span>Updated</span>
              <select>
                <option>Today</option>
                <option>This week</option>
                <option>This month</option>
              </select>
            </div>

            <div className="filter-footer">
              <a href="#">Show notes shared with me</a>
              <a href="#">Show notes in Spaces</a>
            </div>
          </div>
        )}
        {/* show hover view */}
        {isHoverView && !showViewOption && (
          <div className="template-boxview">view options</div>
        )}
        {/* Show view options */}
        {showViewOption && (
          <div className="view-dropdown">
            <p>NOTE LIST VIEW</p>
            <ul>
              <li>📋 Cards</li>
              <li>✂️ Snippets</li>
              <li>📑 Side list</li>
              <li>📝 Top list</li>
            </ul>
            <div className="divider"></div>
            <p>NOTE PREVIEW</p>
            <ul>
              <li>Show images</li>
              <li>Show body text</li>
              <li>Show tags</li>
              <li>Show reminders</li>
            </ul>
          </div>
        )}
        {/* logic chinh */}

        <div className="template-content">
          <img src="./imglist/unnamed.webp" alt="" />
          <h2>Tạo ra mẫu ghi chú của riêng bạn </h2>
          <p>
            Lưu bất kỳ ghi chú nào dưới dạng mẫu để đơn giản hóa mọi công việc
            lặp đi lặp lại!
          </p>

          <button
            class="template-btn"
            onclick="window.location.href='https://www.google.com'"
          >
            Thư viện mẫu ↗
          </button>
        </div>
      </div>
    </>
  );
}

export default Template;
