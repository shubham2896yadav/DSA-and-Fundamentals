//Container With Most Water
/*
⭐ Term 1: Width = distance between walls

Left wall = index 0
Right wall = index 8
So dono ke beech distance = 8
Isko hi width bolte hain.

⭐ Term 2: Height decide kaun karega?

Jab aap do walls se container banate ho →
pani utna hi atta hai jitna choti wall ki height ho.

Kyoon?
Kyoki pani choti wall se overflow ho jayega.

Example:
Left wall height = 1
Right wall height = 7
Container ki height = 1 (choti wali)
Yahi min (minimum) hota hai.

⭐ Term 3: Area = width × height

Formula from container:
Area = Width * Height (shorter wall)

Yani:
Width = 8
Height = min(1,7) = 1
So:
Area = 8 × 1 = 8


Iska matlab:

👉 "Agar aap index 0 aur index 8 ki wall use karte ho, to container maximum 8 units pani rakh sakta hai."
*/
var maxArea = function (height) {
    let left = 0;
    let right = height.length - 1;
    let maxArea = 0;

    while (left < right) {
        const width = right - left;
        const minHeight = Math.min(height[left], height[right]);
        const area = width * minHeight;

        maxArea = Math.max(maxArea, area);

        if (height[left] < height[right]) {
            left++;   // move the shorter wall
        } else {
            right--;  // move the shorter wall
        }
    }

    return maxArea;
};
/*
Kaun sa pointer move karna hai?
👉 Always shorter line ko move karo.

Kyoon?
Because area me height decide hoti hai minimum se.
Example:
Left = 1, Right = 8 → min height = 1
Width = big

Agar right ko move karoge (index 8 wali line), phir bhi height 1 hi rahegi → area improve nahi hoga.

Par left ko move karoge to shayad ek badi height mil jaye → area badh sakta hai.

✔️ Rule:

Agar height[left] < height[right] → left++
Else → right--
Bas itna hi logic hai.
*/
