document.addEventListener('DOMContentLoaded', () => {
	const names = ['Garfield', 'Odie', 'Nermal', 'Pooky', 'Jon'];
	const select = document.getElementById('character-select');
	const img = document.getElementById('character-image');

	// populate the select box
	names.forEach(name => {
		const option = document.createElement('option');
		option.value = name;
		option.textContent = name;
		select.appendChild(option);
	});

	// set initial selection
	select.value = names[0];
	img.src = `images/${names[0]}.jpg`;
	img.alt = names[0];

	// change image when selection changes
	select.addEventListener('change', () => {
		const name = select.value;
		img.src = `images/${name}.jpg`;
		img.alt = name;
	});
});
