import React, { useReducer, useState } from 'react';

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface State {
    todos: Todo[];
}

type Action =
    | { type: 'add-todo'; payload: { text: string } }
    | { type: 'toggle-todo'; payload: { id: number } }
    | { type: 'delete-todo'; payload: { id: number } };

const initialState: State = {
    todos: [
        { id: 1, text: 'Aprender useReducer', completed: true },
        { id: 2, text: 'Practicar con un ejemplo', completed: false },
    ],
};

export const ACTIONS = {
    ADD_TODO: 'add-todo' as const,
    TOGGLE_TODO: 'toggle-todo' as const,
    DELETE_TODO: 'delete-todo' as const,
};

// Reto: Completa la lógica del reducer para manejar las acciones.
function reducer(state: State, action: Action): State {
    switch (action.type) {
        case ACTIONS.ADD_TODO:
            // Lógica para añadir un nuevo "todo" al array `state.todos`.
            // No olvides devolver un nuevo objeto de estado.
            console.log("Acción recibida:", action);
            return state; // Reemplaza esto con tu lógica

        case ACTIONS.TOGGLE_TODO:
            // Lógica para cambiar el estado `completed` del "todo" correspondiente.
            // El `id` del todo a modificar está en `action.payload.id`.
            console.log("Acción recibida:", action);
            return state; // Reemplaza esto con tu lógica

        case ACTIONS.DELETE_TODO:
            // Lógica para eliminar un "todo" del array.
            // El `id` del todo a eliminar está en `action.payload.id`.
            console.log("Acción recibida:", action);
            return state; // Reemplaza esto con tu lógica

        default:
            return state;
    }
}

export default function App(): React.ReactElement {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [newTodoText, setNewTodoText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newTodoText.trim() === '') return;

        // Reto: Despacha la acción ADD_TODO con el texto del input como payload.
        // dispatch({ type: ACTIONS.ADD_TODO, payload: { text: newTodoText } });

        setNewTodoText('');
    };

    return (
        <div style={{ padding: 20 }}>
            <h3>Lista de Tareas con useReducer</h3>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={newTodoText}
                    onChange={(e) => setNewTodoText(e.target.value)}
                    placeholder="Añadir nueva tarea"
                />
                <button type="submit">Añadir</button>
            </form>
            <ul>
                {state.todos.map(todo => (
                    <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                        {todo.text}
                        {/* Reto: Despacha la acción TOGGLE_TODO al hacer clic. */}
                        <button>
                            {todo.completed ? 'Undo' : 'Completar'}
                        </button>
                        {/* Reto: Despacha la acción DELETE_TODO al hacer clic. */}
                        <button>
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
