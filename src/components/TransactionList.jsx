import { useState } from 'react';
import { editTransaction, deleteTransaction } from '../services/api';

function TransactionList({ transactions, onUpdate }) {
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleEdit = async (id) => {
    try {
      await editTransaction(id, editForm);
      onUpdate();
      setEditing(null);
    } catch (err) {
      alert('Edit failed or time expired');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete?')) {
      try {
        await deleteTransaction(id);
        onUpdate();
      } catch (err) {
        alert('Delete failed');
      }
    }
  };

  return (
    <ul className="mt-4">
      {transactions.map(t => (
        <li key={t.id} className="border p-2 mb-2 flex justify-between">
          {editing === t.id ? (
            <div>
              <input type="number" value={editForm.amount || t.amount} onChange={(e) => setEditForm({ ...editForm, amount: parseFloat(e.target.value) })} />
              <input type="text" value={editForm.description || t.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
              <button onClick={() => handleEdit(t.id)} className="ml-2 bg-green-500 text-white p-1">Save</button>
              <button onClick={() => setEditing(null)} className="ml-2 bg-gray-300 p-1">Cancel</button>
            </div>
          ) : (
            <>
              <span>{t.description} - {t.amount} ({t.category}, {t.division})</span>
              <div>
                <button onClick={() => { setEditing(t.id); setEditForm(t); }} className="mr-2 bg-yellow-500 text-white p-1">Edit</button>
                <button onClick={() => handleDelete(t.id)} className="bg-red-500 text-white p-1">Delete</button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TransactionList;