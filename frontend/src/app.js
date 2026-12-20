import {
	fetchPositions,
	fetchPlayers,
	createPlayer,
	updatePlayer,
	deletePlayer
} from "./api/api.js";
import { validateInput } from "./utils/helpers.js";
import {
	renderTable,
	renderErrors,
	renderPositionOptions,
	setStatusMessage
} from "./ui/render.js";

const form = document.querySelector("#scout-form");
const submitBtn = form.querySelector("button[type='submit']");
const editIdInput = document.querySelector("#edit-id");
const namaInput = document.querySelector("#nama");
const usiaInput = document.querySelector("#usia");
const posisiInput = document.querySelector("#posisi");
const kakiInput = document.querySelector("#kaki");
const ratingInput = document.querySelector("#rating");
const hargaInput = document.querySelector("#harga");

let players = [];

const refreshTable = () => {
	renderTable(players, {
		onEdit: handleEditClick,
		onDelete: handleDeleteClick
	});
};

const loadPlayers = async () => {
	players = await fetchPlayers();
	refreshTable();
};

const handleEditClick = (id) => {
	const player = players.find((item) => item.id === id);
	if (!player) return;

	editIdInput.value = String(player.id);
	namaInput.value = player.nama;
	usiaInput.value = String(player.usia);
	posisiInput.value = String(player.positionId);
	kakiInput.value = player.kaki;
	ratingInput.value = String(player.rating);
	hargaInput.value = String(player.harga);

	renderErrors({});
	setStatusMessage(`Mode Edit: Mengubah data ${player.nama}`);
};

const handleDeleteClick = async (id) => {
	try {
		setStatusMessage("Menghapus data...");
		await deletePlayer(id);
		await loadPlayers();
		setStatusMessage("Berhasil menghapus data pemain.");
	} catch (error) {
		setStatusMessage(`Gagal: ${error.message}`);
	}
};

form.addEventListener("submit", async (event) => {
	event.preventDefault();

	const formData = {
		nama: namaInput.value.trim(),
		usia: Number(usiaInput.value),
		kaki: kakiInput.value,
		rating: Number(ratingInput.value),
		harga: Number(hargaInput.value),
		positionId: Number(posisiInput.value)
	};

	const { isValid, errors } = validateInput(formData);
	renderErrors(errors);

	if (!isValid) {
		setStatusMessage("Periksa kembali input yang masih salah.");
		return;
	}

	const editId = editIdInput.value;

	try {
		submitBtn.disabled = true;
		setStatusMessage("Menyimpan ke server...");

		if (editId) {
			await updatePlayer(Number(editId), formData);
		} else {
			await createPlayer(formData);
		}

		form.reset();
		editIdInput.value = "";
		await loadPlayers();
		setStatusMessage(
			editId ? "Berhasil memperbarui data pemain." : "Berhasil menambahkan data pemain."
		);
	} catch (error) {
		setStatusMessage(`Gagal: ${error.message}`);
	} finally {
		submitBtn.disabled = false;
	}
});

const init = async () => {
	try {
		setStatusMessage("Memuat data dari server...");
		const positions = await fetchPositions();
		renderPositionOptions(positions);
		await loadPlayers();
		setStatusMessage("");
	} catch (error) {
		setStatusMessage(`Gagal memuat data: ${error.message}`);
	}
};

init();