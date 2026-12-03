
export default class SwitchBeverage {
    constructor() {
        this.beverages = document.querySelectorAll('.beverage');
        this.categories = document.querySelectorAll('.category');

        this.beverages.forEach(beverage => {
            beverage.addEventListener('click', () => {
                
                const clickedBeverage = beverage.id.toLowerCase();

                this.beverages.forEach(btn => {
                    btn.setAttribute('aria-pressed', 'false');
                });

                beverage.setAttribute('aria-pressed', 'true');

                this.categories.forEach(category => {
                    const categoryName = category.dataset.category;

                    if (categoryName === clickedBeverage) {
                       category.classList.add('active');
                    } else {
                        category.classList.remove('active');
                    }
                });
            });
        });
    }
}
