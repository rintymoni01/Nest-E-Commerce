

const SectionHeader = ({colorHeading,heading,discription}) => {
    return (
        <div>
            <div>
                <h3 className='text2xl font-semibold text-[#3BB77E]'>{colorHeading} <span className='text-4xl font-semibold text-[#253D4E]'>{heading}</span></h3>
                <p className='text-xs text-[#253D4E]'>{discription}</p>
            </div>
        </div>
    );
};

export default SectionHeader;