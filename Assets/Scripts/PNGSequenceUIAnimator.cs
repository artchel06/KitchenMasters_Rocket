using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class PNGSequenceUIAnimator : MonoBehaviour
{
    public Sprite[] frames;
    public float frameRate = 10f;

    private Image image;
    private int currentFrame;
    private float timer;
    public int imgNum;


    // Start is called before the first frame update
    void Start()
    {
        image = GetComponent<Image>();
    }

    // Update is called once per frame
    void Update()
    {
        if (frames.Length == 0) return;
        timer += Time.deltaTime;
        if(timer >= 1f / frameRate)
        {
            currentFrame = (currentFrame + 1) % frames.Length;
            image.sprite = frames[currentFrame];
            timer = 0f;
        }
    }
}
