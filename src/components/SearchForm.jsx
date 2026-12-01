import React from 'react'
import { IoSearchOutline } from "react-icons/io5";
import { MdOutlineClear } from "react-icons/md";

export const SearchForm = ({
    searchedText,
    setSearchedText,
    handleSearch, handleClearSearch
}) => {
    return (
        <div className='text-center mb-4'>
            <label className="input">
                <input
                    type="search"
                    placeholder="Search"
                    value={searchedText}
                    onChange={(e) => setSearchedText(e.target.value)}
                />

                <button
                    onClick={handleSearch}
                    disabled={!searchedText}
                    className='btn btn-ghost btn-circle'
                    type="button"
                >
                    <IoSearchOutline size={18}/>
                </button>
            </label>
            <button title='Keresés törlése' className='btn btn-ghost' onClick={handleClearSearch}>
                <MdOutlineClear size={18} className='text-red-600'/>
            </button>
        </div>
    )
}