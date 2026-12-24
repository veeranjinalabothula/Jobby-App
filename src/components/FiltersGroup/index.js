import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const FiltersGroup = ({
  selectedEmploymentTypes,
  selectedSalaryRange,
  onToggleEmploymentType,
  onChangeSalaryRange,
  onClearFilters,
  hasActiveFilters,
}) => (
  <div className="filters-group-container">
    <hr className="filters-separator" />

    <h2 className="filters-heading">Type of Employment</h2>

    <ul className="filters-list">
      {employmentTypesList.map(eachType => {
        const isChecked = selectedEmploymentTypes.includes(
          eachType.employmentTypeId,
        )

        return (
          <li key={eachType.employmentTypeId} className="filter-list-item">
            <input
              type="checkbox"
              id={eachType.employmentTypeId}
              className="filter-input"
              checked={isChecked}
              onChange={() =>
                onToggleEmploymentType(eachType.employmentTypeId)
              }
            />
            <label
              htmlFor={eachType.employmentTypeId}
              className="filter-label"
            >
              {eachType.label}
            </label>
          </li>
        )
      })}
    </ul>

    <hr className="filters-separator" />

    <h2 className="filters-heading">Salary Range</h2>

    <ul className="filters-list">
      {salaryRangesList.map(eachRange => (
        <li key={eachRange.salaryRangeId} className="filter-list-item">
          <input
            type="radio"
            name="salaryRange"
            id={eachRange.salaryRangeId}
            className="filter-input"
            checked={selectedSalaryRange === eachRange.salaryRangeId}
            onChange={() => onChangeSalaryRange(eachRange.salaryRangeId)}
          />
          <label htmlFor={eachRange.salaryRangeId} className="filter-label">
            {eachRange.label}
          </label>
        </li>
      ))}
    </ul>

    {hasActiveFilters && (
      <button
        type="button"
        className="clear-filters-button"
        onClick={onClearFilters}
      >
        Clear Filters
      </button>
    )}
  </div>
)

export default FiltersGroup
