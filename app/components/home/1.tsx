import Image from 'next/image'

export default function OnlyPhotos({ photo }: { photo: string }) {
  return (
    <div>
        <Image src={photo} alt= ""
            width={500}
            height={500}
            className="w-full transition-transform duration-300 hover:scale-110 cursor-pointer"
            data-aos="flip-left"
            data-aos-duration="1000"
        >

        </Image>

    </div>
  );
}
