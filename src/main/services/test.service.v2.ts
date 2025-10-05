
class TestService {
    private spins: number[] = [];

    public createSpins(numSpins: number): number[] {
        this.spins = [];
        for (let i = 0; i < numSpins; i++) {
            this.spins.push(Math.floor(Math.random() * 100));
        }
        return this.spins;
    }

    public getSpins(): number[] {
        return this.spins;
    }
}

export default new TestService();
