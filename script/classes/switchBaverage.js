
export default class SwitchBeverage {
    constructor() {
        this.beverages = document.querySelectorAll('.beverage');
        this.categories = document.querySelectorAll('.category');
        this.isSwitching = false;

        this.beverages.forEach(beverage => {
            beverage.addEventListener('click', () => {

                if (this.isSwitching) return;

                const clickedBeverage = beverage.id.toLowerCase();

                this.beverages.forEach(btn => {
                    btn.setAttribute('aria-pressed', 'false');
                });

                beverage.setAttribute('aria-pressed', 'true');

                this.categories.forEach(category => {
                    const categoryName = category.dataset.category;

                    if (categoryName === clickedBeverage) {
                        const currentCategory = document.querySelector('.category.active');
                        if (currentCategory === category) return;

                        if (currentCategory) {
                            this.isSwitching = true;

                            currentCategory.classList.add('is-exiting');
                            currentCategory.addEventListener('animationend', function handleExit(event) {
                                if (event.animationName !== 'fadeOut') return;
                                currentCategory.classList.remove('active', 'is-exiting');

                                category.classList.add('active');
                                this.isSwitching = false;
                            }.bind(this));

                        } else {

                            category.classList.add('active');
                        }
                    }
                });
            });
        });
    }
}
