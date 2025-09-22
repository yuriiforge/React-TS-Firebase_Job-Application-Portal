import React from 'react';
import type { JobPostWithId } from '../types/jobs';

export interface JobFilters {
  location: string;
  industry: string;
  experience: string;
}

interface FiltersProps {
  filters: JobFilters;
  setFilters: React.Dispatch<React.SetStateAction<JobFilters>>;
  setData: React.Dispatch<React.SetStateAction<JobPostWithId[]>>;
}

const Filters: React.FC<FiltersProps> = ({ filters, setFilters }) => {
  const handleClear = () => {
    setFilters({ location: '', industry: '', experience: '' });
  };

  return (
    <div className="d-flex justify-content-start gap-2">
      <select
        value={filters.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
      >
        <option value="">Location</option>
        <option value="europe">Europe</option>
        <option value="usa">USA</option>
        <option value="uk">UK</option>
      </select>

      <select
        value={filters.industry}
        onChange={(e) => setFilters({ ...filters, industry: e.target.value })}
      >
        <option value="">Industry</option>
        <option value="it">IT</option>
        <option value="finance">Finance</option>
        <option value="marketing">Marketing</option>
      </select>

      <select
        value={filters.experience}
        onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
      >
        <option value="">Experience</option>
        <option value="0">Fresher</option>
        <option value="1">1 Year</option>
        <option value="2">2 Years</option>
        <option value="3">3 Years</option>
      </select>

      <button className="primary-outlined-btn" onClick={handleClear}>
        CLEAR
      </button>
    </div>
  );
};

export default Filters;
