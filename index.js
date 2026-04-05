import {createServer, request} from 'http';
import {deleteComputer, getComputers,saveComputers} from './data.js';
import {createList, getForm, getComputerContent, view} from './content.js';
import {parse}from 'querystring';
import {readFile} from 'fs/promises';

const server = createServer(async (request, response) => {
    // /delete/id
    // /add
    const parts =request.url.split('/');
    const computers = getComputers();

    if (request.method == 'POST') {
        let body = '';

        request.on('readable', () => {
            const data = request.read();

            if (data != null) {
                body += data;
            }
        });
        request.on('end', () => {
            const computer = parse(body);

            saveComputers({
                make: computer.computer_make,
                model: computer.computer_model
            });

            redirect(response, '/');
        })


    } else { //GET
        if (parts.includes('delete')) {
            handleDelete(parts[2]);
            redirect(response, '/');
        } else if (request.url == '/assets/css/style.css') {
            try {
                const cssFileName = './public/assets/css/style.css';
                const css = await readFile(cssFileName, {encoding: 'utf8'});

                response.end(css);
            } catch (err) {
                response.statusCode = 404;
                response.end();
            }

        }else {

            response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});

            const url = new URL(request.url, 'http://localhost');

            const id = url.searchParams.get('id');

            let content ='';

            if (parts.includes('add')) {
                content = getForm();
            } else if (id) {
                let computer = computers.find(g => g.id == id);
                content = getComputerContent(computer);
            } else {
                content = createList(computers);
            }

            response.end(view(content));
            }
    }
});

function handleDelete(id) {
    deleteComputer(id);
}

function redirect(response, to) {
    response.writeHead(302, {location: to, 'Content-Type': 'text/plain'});
    response.end(`Redirect to ${to}`);
}

server.listen(80, () => {
    console.log(`Server is listening at http://localhost:${server.address().port}`)
});