import React, { useState } from 'react';
import './SearchComponent.css';
import ShowCourseComponent from './ShowCourseCoponent';
import { useLocation, useNavigate } from 'react-router-dom';
 // Import your ShowCourseComponent
function SearchComponent({
    searchCourse,
    courseSearchUserFunction,
    filterCourseFunction,
    courses,
    addCourseToCartFunction
}) {
    const location = useLocation();
    const navigate = useNavigate();
    const { selectedMovie, selectedDate, selectedTime, userName, bookedSeats, theaterName, theaterLocation, theaterAC, theaterShowTimes, theaterId } = location.state || {};
    const [showSkip, setShowSkip] = useState(true);
    const [showCanteenProducts, setShowCanteenProducts] = useState(false);

    const handleSkipClick = () => {
        // Normally you would navigate to payment, but you said now stay on the same page

        alert('Navigating to Payment Page...'); // Or use navigate('/payment') if needed
        navigate('/GPay', {
            state: {movie: selectedMovie, date: selectedDate, time: selectedTime, userName, bookedSeats, theaterName, theaterLocation, theaterAC, theaterShowTimes, theaterId}
        });
    };

    const handleCanteenClick = () => {
        setShowSkip(false);
        setShowCanteenProducts(true);
    };

    return (
        <header className="App-header">
            <div className="button-row">
                {showSkip && (
                    <button className="header-button skip-button" onClick={handleSkipClick}>
                        Skip
                    </button>
                )}
        
            </div>

            <h1>Gateway Shopping Cart</h1>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search for GSS Products..."
                    value={searchCourse}
                    onChange={courseSearchUserFunction}
                />
            </div>

            {showCanteenProducts && (
                <ShowCourseComponent
                    courses={courses}
                    filterCourseFunction={filterCourseFunction}
                    addCourseToCartFunction={addCourseToCartFunction}
                />
            )}
        </header>
    );
}

export default SearchComponent;
