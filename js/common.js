document.addEventListener("DOMContentLoaded", function () {
	const nav = document.querySelector("header");
	const btn = document.querySelector(".header__toggleBtn");
	const mask = document.querySelector(".header__mask");

	// メニューの開閉
	btn.addEventListener("click", function () {
		if (!nav.classList.contains("js-open")){
			nav.classList.add("js-open");
		} else {
			nav.classList.remove("js-open");
		}
	});

	if (!mask) {
		return false;
	}

	// マウスをクリックしてメニューを閉じる
	mask.addEventListener("click", function () {
		nav.classList.remove("js-open");
	});


});
