// Menunggu semua konten HTML dimuat sebelum JavaScript dijalankan
document.addEventListener('DOMContentLoaded', () => {

    // 1. Mengambil semua elemen HTML yang kita perlukan untuk interaksi
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');
    const todoList = document.getElementById('todo-list');
    const deleteAllBtn = document.getElementById('delete-all-btn');
    const noTaskMessage = document.getElementById('no-task-message');

    // Fungsi kecil untuk memeriksa apakah ada tugas di dalam daftar
    // Jika tidak ada, pesan "No task found" akan muncul
    const updateTaskMessage = () => {
        // -1 karena div no-task-message juga dihitung sebagai 'child'
        if (todoList.children.length - 1 > 0) {
            noTaskMessage.style.display = 'none'; // Sembunyikan pesan
        } else {
            noTaskMessage.style.display = 'block'; // Tampilkan pesan
        }
    };

    // 2. LOGIKA UNTUK MENAMBAHKAN TUGAS BARU
    todoForm.addEventListener('submit', (event) => {
        // Mencegah form dari perilaku default (reload halaman)
        event.preventDefault();

        // Mengambil nilai dari input dan menghapus spasi kosong
        const taskText = todoInput.value.trim();
        const taskDate = todoDate.value;

        // Validasi: Jika input tugas kosong, tampilkan peringatan
        if (taskText === '') {
            alert('Please enter a task!');
            return; // Hentikan fungsi jika kosong
        }

        // Membuat elemen HTML untuk tugas baru
        const taskItem = document.createElement('div');
        // Menambahkan class Tailwind agar tampilannya sama
        taskItem.className = 'grid grid-cols-4 gap-4 items-center bg-gray-700 p-3 rounded-md mb-2 animate-fade-in';

        // Mengisi HTML di dalam elemen tugas baru
        taskItem.innerHTML = `
            <span class="break-words">${taskText}</span>
            <span>${taskDate || 'No date'}</span>
            <span class="text-yellow-400">Ongoing</span>
            <div class="flex gap-2 justify-end">
                <button class="text-green-500 hover:text-green-400 complete-btn">Done</button>
                <button class="text-red-500 hover:text-red-400 delete-btn">Delete</button>
            </div>
        `;
        
        // Menambahkan tugas baru ke dalam daftar
        todoList.appendChild(taskItem);

        // Mengosongkan kolom input setelah tugas ditambahkan
        todoInput.value = '';
        todoDate.value = '';

        // Memperbarui pesan "No task found"
        updateTaskMessage();
    });

    // 3. LOGIKA UNTUK MENGHAPUS & MENYELESAIKAN TUGAS
    // Kita gunakan satu event listener di 'todoList' untuk menangani semua tombol di dalamnya
    todoList.addEventListener('click', (event) => {
        const target = event.target;
        const taskItem = target.closest('.grid'); // Cari elemen tugas terdekat

        // Jika tombol 'Delete' yang diklik
        if (target.classList.contains('delete-btn')) {
            taskItem.remove();
        }

        // Jika tombol 'Done' yang diklik
        if (target.classList.contains('complete-btn')) {
            const taskText = taskItem.querySelector('span:first-child');
            const statusText = taskItem.querySelector('span:nth-child(3)');

            taskText.classList.toggle('line-through'); // Coret teks tugas
            
            // Ubah status
            if (statusText.innerText === 'Ongoing') {
                statusText.innerText = 'Completed';
                statusText.classList.remove('text-yellow-400');
                statusText.classList.add('text-green-400');
            } else {
                statusText.innerText = 'Ongoing';
                statusText.classList.remove('text-green-400');
                statusText.classList.add('text-yellow-400');
            }
        }
        
        // Selalu perbarui pesan setelah ada aksi
        updateTaskMessage();
    });

    // 4. LOGIKA UNTUK MENGHAPUS SEMUA TUGAS
    deleteAllBtn.addEventListener('click', () => {
        // Hapus semua isi dari todoList, kecuali pesan 'no task'
        todoList.innerHTML = '';
        todoList.appendChild(noTaskMessage); // Tambahkan lagi pesannya
        updateTaskMessage();
    });
    
    // Panggil fungsi ini saat halaman pertama kali dimuat
    updateTaskMessage();
});