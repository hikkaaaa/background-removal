document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const processBtn = document.getElementById('process-btn');
    const resultSection = document.getElementById('result-section');
    const originalPreview = document.getElementById('original-preview');
    const processedPreview = document.getElementById('processed-preview');
    const downloadBtn = document.getElementById('download-btn');
    const resetBtn = document.getElementById('reset-btn');
    const loader = document.getElementById('loader');

    let currentFile = null;

    // Drag and Drop
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer.files.length) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    // Click to browse
    dropZone.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFile(e.target.files[0]);
        }
    });

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file (PNG, JPG).');
            return;
        }

        currentFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            originalPreview.src = e.target.result;
            // Reset result view
            processedPreview.src = '';
            processedPreview.style.display = 'none';
            resultSection.classList.remove('hidden');
            processBtn.disabled = false;
            // Scroll to controls
            processBtn.scrollIntoView({ behavior: 'smooth' });
        };
        reader.readAsDataURL(file);
    }

    // Process Image
    processBtn.addEventListener('click', async () => {
        if (!currentFile) return;

        const mode = document.querySelector('input[name="mode"]:checked').value;
        const formData = new FormData();
        formData.append('file', currentFile);

        // UI State
        processBtn.disabled = true;
        processBtn.textContent = 'Processing...';
        loader.classList.remove('hidden');
        processedPreview.style.display = 'none';

        try {
            const response = await fetch(`/remove-bg?mode=${mode}`, {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error('Processing failed');
            }

            const blob = await response.blob();
            const url = URL.createObjectURL(blob);

            processedPreview.src = url;
            processedPreview.style.display = 'block';

            // Setup download
            downloadBtn.href = url;
            downloadBtn.download = `removed-bg-${currentFile.name.split('.')[0]}.png`;

        } catch (error) {
            console.error(error);
            alert('An error occurred while processing uploaded image.');
        } finally {
            // Restore UI
            processBtn.textContent = 'Remove Background';
            loader.classList.add('hidden');
            // If we successfully got an image, we might want to keep the button disabled or enable it to re-run? 
            // Let's enable it so they can re-run with different mode
            processBtn.disabled = false;
        }
    });

    // Reset
    resetBtn.addEventListener('click', () => {
        currentFile = null;
        fileInput.value = '';
        resultSection.classList.add('hidden');
        originalPreview.src = '';
        processedPreview.src = '';
        processBtn.disabled = true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
