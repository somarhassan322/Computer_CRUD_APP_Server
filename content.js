export const createList = (computers) => `<h2> My Computers <a href="/add"> Add New Computer</a><h2>
            <ul>${computers.map(createListItem).join('\n')}<ul>`;

const createListItem = ({id, make, model}) => `<li><a href="?id=${id}">${make} ${model}</a></li>`;

export const getForm = () => `    
    <form method="post" action="/save">
        <div>
            Make: <input type="text" name="computer_make" />
        </div>
        <div>
            Model: <input type="text" name="computer_model" />
        </div>
        <div>
            <button type="submit">Save</button>
        </div>
    </form>`;

export function getComputerContent(computer) {
    if (computer) {
        return `<h2>${computer.make} ${computer.model}</h2>
        <p><a href="/delete/${computer.id}">Delete</a></p>`;
    } else {
        return `<p> Computer dose not exist</p>`;
    }
}

export const view = (content) => `<!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta http-equiv="X-UA-Compatible" content="IE=edge">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Computers</title>
                <link rel="stylesheet" href="/assets/css/style.css"
            </head>
            <body >
                ${ content }
            </body>
            </html> `;


