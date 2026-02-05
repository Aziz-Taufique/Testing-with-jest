const mathsOperation = require("../calculator");

describe("Calculator Tests", () => {
	var input1 = 0;
	var input2 = 0;
	
	beforeAll(() => {
		console.log("beforeAll called")
	})


	afterAll(() => {
		console.log("afterAll called")
	})

	beforeEach(() => {
		console.log("beforeEach called")
		input1 = 1;
		input2 = 2;
	})

	afterEach(() => {
		console.log("afterEach called")
	})

	test('add', () => {
		var res = mathsOperation.add(1, 3);
		expect(res).toBe(4);
	})

	test('diff', () => {
		var res = mathsOperation.sub(3, 1);
		expect(res).toBe(2);
	})
})
