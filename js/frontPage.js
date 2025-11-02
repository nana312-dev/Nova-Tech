document.addEventListener("DOMContentLoaded", function () {
/* ここから記述します。*/

	// スムーススクロールを設定
	const scrollLinks = document.querySelectorAll('a[href^="#"]');   // ページ内の＃で始まるリンクを全部拾う

	scrollLinks.forEach((link) => {
		link.addEventListener("click", function (e) {
			e.preventDefault();
			const headerHeight = document.querySelector("header").offsetHeight;  
            // 画面の上に固定されているヘッダーの高さを測る。そのまま目的地に行くとヘッダーに隠れてしまうため、この高さぶんだけ位置をずらす
			const targetId = this.getAttribute("href");
            // クリックしたリンクの行き先（例：#about）を取り出す
			const targetElement = document.querySelector(targetId);
            // その行き先に対応する要素（id="about"の要素）をページの中から探します
			const targetPosition = targetElement.offsetTop - headerHeight;
            // ページのいちばん上から目的地の上端までの距離を測り、ヘッダーの高さぶん引いて「ちょうど見える位置」を計算する
            
			if (targetElement) {
				window.scrollTo({
					top: targetPosition,
					behavior: "smooth",
				});
				// 行き先が見つからない（IDのつづりミスなど）時は、何もしないで終了
			}
		});
	});

	//トップへ戻るボタンを取得する
	const pageTopBtn = document.getElementById("js-scrollTop");

	// スクロールイベントリスナーを追加
	window.addEventListener("scroll", function () {
		// 現在のスクロール位置を取得
		let scrollPosition = window.scrollY;

		// 500pxより下までスクロールしたら、トップへ戻るボダンを表示/それより上なら非表示
		if (scrollPosition > 500) {
			pageTopBtn.style.opacity = "1";
		} else {
			pageTopBtn.style.opacity = "0";
		}

		//フェードインする画像（.js-fadeIn）を取得する
		const contents = document.querySelectorAll(".js-fadeIn");
		contents.forEach((el) => {
			const windowHeight = window.innerHeight;
			const elementTop = el.getBoundingClientRect().top;
			const elementBottom = el.getBoundingClientRect().bottom;
			//  windowHeight → 画面の高さ  elementTop → 要素の上端がどこにあるか  elementBottom → 要素の下端がどこにあるか

			//画像が画面の下に出た時点でフェードインする（.is-scrollInを追加）
			if (elementTop < windowHeight && elementBottom >= 0) {
				el.classList.add("is-scrollIn");
			}
		});
	});

	//トップへ戻るスクロールのアニメーション
	pageTopBtn.addEventListener("click", () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	});
});
