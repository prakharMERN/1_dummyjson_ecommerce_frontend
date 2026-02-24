
const Select = ({ options, selectChange,defaultValue=options[0] }) => {
    return (
        <select className='bg-gray-200 px-2 py-1 rounded-lg hover:cursor-pointer' defaultValue={defaultValue} onChange={e => selectChange(e.target.value)} >
            {options.map(option => <option key={option} >{option}</option>)}
        </select>
    )
}

export default Select