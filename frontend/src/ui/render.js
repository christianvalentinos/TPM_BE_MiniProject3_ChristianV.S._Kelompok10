const createCell = (text) => {
	const td = document.createElement("td");
	td.textContent = text;
	return td;
};

export const renderPositionOptions = (positions) => {
	const select = document.querySelector("#posisi");
	select.replaceChildren();

	positions.forEach((position) => {
		const option = document.createElement("option");
		option.value = String(position.id);
		option.textContent = position.nama;
		select.append(option);
	});
};

export const renderTable = (playersList, { onEdit, onDelete }) => {
	const tbody = document.querySelector("#scout-table-body");
	tbody.replaceChildren();

	playersList.forEach((player) => {
		const tr = document.createElement("tr");

		const hargaLabel = `${player.harga} juta`;

		const actionTd = document.createElement("td");

		const editBtn = document.createElement("button");
		editBtn.type = "button";
		editBtn.textContent = "Edit";
		editBtn.addEventListener("click", () => onEdit(player.id));

		const deleteBtn = document.createElement("button");
		deleteBtn.type = "button";
		deleteBtn.textContent = "Hapus";
		deleteBtn.addEventListener("click", () => onDelete(player.id));

		actionTd.append(editBtn, " ", deleteBtn);

		tr.append(
			createCell(player.nama),
			createCell(String(player.usia)),
			createCell(player.position.kode),
			createCell(player.kaki),
			createCell(String(player.rating)),
			createCell(hargaLabel),
			actionTd
		);

		tbody.append(tr);
	});
};

export const renderErrors = (errors = {}) => {
	document.querySelector("#err-nama").textContent = errors.nama || "";
	document.querySelector("#err-usia").textContent = errors.usia || "";
	document.querySelector("#err-rating").textContent = errors.rating || "";
	document.querySelector("#err-harga").textContent = errors.harga || "";
};

export const setStatusMessage = (message) => {
	document.querySelector("#status-msg").textContent = message;
};