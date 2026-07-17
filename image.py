from tkinter import *
from tkinter import filedialog, simpledialog, messagebox
from PIL import Image, ImageTk, ImageEnhance, ImageFilter

root = Tk()
root.title("Image Processing Utility")
root.geometry("900x700")

image = None
display_image = None

# ---------------- Open Image ----------------
def open_image():
    global image
    file_path = filedialog.askopenfilename(
        filetypes=[("Image Files", "*.jpg *.jpeg *.png *.bmp")]
    )

    if file_path:
        image = Image.open(file_path)
        show_image()

# ---------------- Display Image ----------------
def show_image():
    global display_image

    img = image.copy()
    img.thumbnail((500, 500))

    display_image = ImageTk.PhotoImage(img)

    image_label.config(image=display_image)
    image_label.image = display_image

# ---------------- Resize ----------------
def resize_image():
    global image

    if image:
        width = simpledialog.askinteger("Width", "Enter Width:")
        height = simpledialog.askinteger("Height", "Enter Height:")

        if width and height:
            image = image.resize((width, height))
            show_image()

# ---------------- Crop ----------------
def crop_image():
    global image

    if image:
        left = simpledialog.askinteger("Left", "Left:")
        top = simpledialog.askinteger("Top", "Top:")
        right = simpledialog.askinteger("Right", "Right:")
        bottom = simpledialog.askinteger("Bottom", "Bottom:")

        image = image.crop((left, top, right, bottom))
        show_image()

# ---------------- Grayscale ----------------
def grayscale():
    global image

    if image:
        image = image.convert("L")
        show_image()

# ---------------- Brightness ----------------
def brightness():
    global image

    if image:
        value = simpledialog.askfloat(
            "Brightness",
            "Enter Brightness (0.5 - 2.0):"
        )

        enhancer = ImageEnhance.Brightness(image)
        image = enhancer.enhance(value)
        show_image()

# ---------------- Blur ----------------
def blur():
    global image

    if image:
        image = image.filter(ImageFilter.BLUR)
        show_image()

# ---------------- Rotate ----------------
def rotate():
    global image

    if image:
        image = image.rotate(90, expand=True)
        show_image()

# ---------------- Flip ----------------
def flip():
    global image

    if image:
        image = image.transpose(Image.FLIP_LEFT_RIGHT)
        show_image()

# ---------------- Save ----------------
def save_image():
    global image

    if image:
        file = filedialog.asksaveasfilename(
            defaultextension=".jpg",
            filetypes=[
                ("JPEG", "*.jpg"),
                ("PNG", "*.png")
            ]
        )

        if file:
            image.save(file)
            messagebox.showinfo("Success", "Image Saved Successfully!")

# ---------------- Buttons ----------------

Button(root, text="Open Image", command=open_image, width=20).pack(pady=5)

Button(root, text="Resize", command=resize_image, width=20).pack(pady=5)

Button(root, text="Crop", command=crop_image, width=20).pack(pady=5)

Button(root, text="Grayscale", command=grayscale, width=20).pack(pady=5)

Button(root, text="Brightness", command=brightness, width=20).pack(pady=5)

Button(root, text="Blur", command=blur, width=20).pack(pady=5)

Button(root, text="Rotate", command=rotate, width=20).pack(pady=5)

Button(root, text="Flip", command=flip, width=20).pack(pady=5)

Button(root, text="Save Image", command=save_image, width=20).pack(pady=5)

image_label = Label(root)
image_label.pack(pady=20)

root.mainloop()