import React, { useState } from 'react'
import { BsStar, BsStarFill } from 'react-icons/bs';

const StarRatings = ({numberOfStars=5, currentRating=0}) => {
    const [stars, setStars] = useState(new Array(numberOfStars).fill(0));
    const [numberOfStarSelected, setNumberOfStarSelected] = useState(currentRating);
    const [numberOfStarSelectedOnHover, setNumberOfStarSelectedOnHover] = useState(0);

  return (
    <div className='star-container'>
        {
            currentRating <= numberOfStars ? (stars?.map((_, index) => {
                return (
                    <div
                        key={index}
                        className='star'
                        onClick={() => {
                            setNumberOfStarSelected(index + 1)
                        }}
                        onMouseEnter={() => {
                            setNumberOfStarSelectedOnHover(index + 1)
                        }}
                        onMouseLeave={() => {
                            setNumberOfStarSelectedOnHover(0);
                        }}
                    >
                        {
                            (index < (numberOfStarSelectedOnHover || numberOfStarSelected)) ? <BsStarFill /> : <BsStar />
                        }
                    </div>
                )
            })) : (
                <div>Current rating exceeds total number of stars</div>
            )
        }
    </div>
  )
}

export default StarRatings