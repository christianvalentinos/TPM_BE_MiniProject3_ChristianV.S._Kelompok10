export const validateInput = (data) => {
	const errors = {};

	if (!data.nama || data.nama.trim() === "") {
		errors.nama = "Nama pemain wajib diisi";
	}

	if (Number.isNaN(data.usia) || data.usia <= 0) {
		errors.usia = "Usia wajib diisi dan harus lebih dari 0";
	}

	if (Number.isNaN(data.rating) || data.rating < 1 || data.rating > 100) {
		errors.rating = "Potential rating harus antara 1 - 100";
	}

	if (Number.isNaN(data.harga) || data.harga <= 0) {
		errors.harga = "Harga harus lebih dari 0";
	}

	return {
		isValid: Object.keys(errors).length === 0,
		errors
	};
};