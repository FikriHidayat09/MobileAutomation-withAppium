import { expect } from 'chai';

describe('API Demos', () => {
    it('coba buka aplikasi nya', async () => {
        console.log('✅ Aplikasi terbuka');
        expect(true).to.equal(true);

        //Locator
        const buttonApp = await $('//android.widget.TextView[@content-desc="App"]');
        await buttonApp.click();
    });
});
