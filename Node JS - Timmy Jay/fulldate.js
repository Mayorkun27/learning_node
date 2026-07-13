const getFullDate = (toDay, toMonth, toYear) => {
    return `Today's date is ${toDay+"th"} / ${toMonth} / ${toYear}`;
};

const randomColor = () => {
    let colors = ['red','blue','black', 'aquamarine', 'aqua', '#fff', 'indigo']
    let color = Math.floor(Math.random()*colors.length)
    return  `${colors[color]}`
    // body.style.backgroundColor = colour
}

module.exports = {getFullDate, randomColor}