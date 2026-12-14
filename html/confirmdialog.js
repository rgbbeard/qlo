import {
	isNull,
    isUndefined,
    isDeclared,
    isFunction,
    isDict,
    isArray,
	$
} from "../utilities.js";
import E from "./e.js";

export default class ConfirmDialog {
	constructor(data = {
		confirmAction: undefined,
		cancelAction: undefined,
		cancelText: "",
		confirmText: "",
		deleteOnConfirm: true,
		deleteOnCancel: true,
		title: ""
	}) {
		this.title = "Confirm?";
		this.cancelText = "Cancel";
		this.confirmText = "Confirm";
		this.deleteOnCancel = true;
		this.deleteOnConfirm = true;

		this.setParams(data);

		let 
			cid = $(".confirm-window-background").length + 1,
			confirmId = "#confirm_dialog_" + cid,
			confirm = new E({
				type: "div",
				id: [confirmId],
				class: ["confirm-window-background"],
				children: [
					new E({
						type: "div",
						class: ["confirm-window-content"],
						children: [
							new E({
								type: "p",
								class: ["confirm-window-title"],
								text: this.title
							}),
							new E({
								type: "span",
								class: ["btn", "btn-default", "btn-xxs", "secondary"],
								text: this.cancelText,
								click: () => this.#settle(false)
							}),
							new E({
								type: "span",
								class: ["btn", "btn-info", "btn-xxs", "warning"],
								text: this.confirmText,
								click: () => this.#settle(true)
							})
						]
					})
				]
			});

		this.confirm = confirm;
		return this;
	}

	setParams(data) {
		//Set title text
		if(isDeclared(data.title)) {
			this.title = String(data.title);
		}

		//Set cancel button text
		if(isDeclared(data.cancelText)) {
			this.cancelText = String(data.cancelText);
		}

		//Set confirm button text
		if(isDeclared(data.confirmText)) {
			this.confirmText = String(data.confirmText);
		}

		//Remove confirmation window on button click
		if(
			isDeclared(data.deleteOnCancel) 
			&& data.deleteOnConfirm.toBool() === false
		) {
			this.deleteOnCancel = false;
		}

		if(
			isDeclared(data.deleteOnConfirm) 
			&& data.deleteOnConfirm.toBool() === false
		) {
			this.deleteOnConfirm = false;
		}
	}

	render() {
	    document.body.appendChild(this.confirm);

	    return new Promise((resolve) => {
	        this._resolve = resolve;
	    });
	}

	#settle(result) {
	    const action = result ? this.confirmAction : this.cancelAction;
	    if (isFunction(action)) action();

	    const shouldDelete = result ? this.deleteOnConfirm : this.deleteOnCancel;
	    if (shouldDelete) this.deleteWindow();

	    if (this._resolve) {
	        this._resolve(result);
	        this._resolve = null;
	    }
	}

	deleteWindow() {
		this.confirm.parentNode.removeChild(this.confirm);
	}
}