let id =1;
function newId() {
    return id++;
}

const computers = [
    {id: newId(), make: 'Lenovo', model: 'Thinkpad'},
    {id: newId(),make: 'Dell', model: 'Inspiron'},
    {id: newId(),make: 'HP', model: 'Victos'},
]

export const getComputers = () => computers;
export function saveComputers(computer) {
    computer.id = newId();
    computers.push(computer);
}

export function deleteComputer(id) {
    let index = computers.findIndex(g => g.id == id);

    //TODO: check index

    computers.splice(index,1);
}